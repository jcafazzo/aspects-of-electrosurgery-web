-- ===== member 25 [bitmap] name='scroll bar' spec=000201c2013b02a9014b6c2a00000000000002360143
on mouseDown
  clickOnBar
end

-- ===== member 26 [bitmap] name='scroll box' spec=0002009d018600ad01965e1000000000000000a5018e
on mouseDown
  posBox
end

-- ===== member 28 [bitmap] name='scroll up' spec=0002010f018c011f019c5e2a00000000000001170194
on mouseDown
  put the clickOn into c
  set the castNum of sprite c = the number of member "scroll up 2"
  updateStage
  scrollUpArrow
  repeat while the mouseDown
    scrollUpArrow
  end repeat
end

-- ===== member 30 [bitmap] name='scroll down' spec=00020095010a00a5011a5e20000000000000009d0112
on mouseDown
  put the clickOn into c
  set the castNum of sprite c = the number of member "scroll down 2"
  updateStage
  scrollDownArrow
  repeat while the mouseDown
    scrollDownArrow
  end repeat
end

-- ===== member 32 [script] name='' spec=0001
on exitFrame
  go to the frame
end

-- ===== member 33 [bitmap] name='barSprite' spec=801a043501b7054501d08c00000000000000051401630008ffff0000
on mouseUp
  ClickonBar
end

-- ===== member 45 [script] name='' spec=0003
on startMovie
  global scrollPos, scrollLineSize, scrollPageSize, ¬
barSprite, boxSprite, contentSprite, maxScroll, ¬
list, topOfScroll, botOfScroll, totalScroll, ¬
botBoxPos, topBoxPos,gbiopolar,scrollLineSize,scrollPos
  
  repeat with i = 6 to 8
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    updatestage
  end repeat
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    updatestage
  end repeat
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
    updatestage
  end repeat
  
  put 1 into scrollPos
  put 10 into scrollLineSize
  put 50 into scrollPageSize
  put 3 into contentSprite
  put 5 into barSprite
  put 8 into boxSprite
  put (the top of sprite barSprite) - (the height of member "scroll up") + 1 into topOfScroll
  put (the bottom of sprite barSprite) + (the height of member "scroll down") into botOfScroll
  put the height of cast (the memberNum of sprite contentSprite) into totalScroll
  put totalScroll-(botOfScroll-topOfScroll) into maxScroll
  put (the height of sprite boxSprite)/2 into a
  put the bottom of sprite barSprite - a into botBoxPos
  put the top of sprite barSprite + a into topBoxPos
  puppetSprite contentSprite, TRUE
  puppetSprite boxSprite, TRUE
  setScrollBox
end

-------------------------------------------------------------------------

on scrollDownArrow
  global  scrollPos,scrollLineSize,maxScroll
  put scrollPos+scrollLineSize into scrollPos
  if scrollPos > maxScroll then put maxScroll into scrollPos
  setScrollBox
end

-------------------------------------------------------------------------

on scrollUpArrow
  global  scrollPos,scrollLineSize,maxScroll
  put scrollPos-scrollLineSize into scrollPos
  if scrollPos < 1 then put 1 into scrollPos
  setScrollBox
end

-------------------------------------------------------------------------

on posBox
  global  scrollPos,scrollLineSize,maxScroll,boxSprite,botBoxPos,topBoxPos
  set the memberNum of sprite boxSprite = the number of member "scroll box 2"
  updateStage
  repeat while the mouseDown
    put the mouseV into v
    put min(v,botBoxPos) into v
    put max(v,topBoxPos) into v
    set the locV of sprite boxSprite = v
    updateStage
  end repeat
  set the memberNum of sprite boxSprite = the number of member "scroll box"
  updateStage
  put float(v-topBoxPos)/float(botBoxPos-topBoxPos) into p
  put integer(p*maxScroll+.5) into scrollPos
  setScrollBox
end

-------------------------------------------------------------------------

on clickOnBar
  global  scrollPos,scrollLineSize,maxScroll,boxSprite,botBoxPos,topBoxPos,scrollPageSize
  put the mouseV into v
  if v < the locV of sprite boxSprite then
    repeat while the mouseDown
      put scrollPos-scrollPageSize into scrollPos
      if scrollPos < 1 then put 1 into scrollPos
      setScrollBox
      if the locV of sprite boxSprite < v then exit repeat
      if not rollover(barSprite) then exit repeat
    end repeat
  else
    repeat while the mouseDown
      put scrollPos+scrollPageSize into scrollPos
      if scrollPos > maxScroll then set scrollPos = maxScroll
      setScrollBox
      if the locV of sprite boxSprite > v then exit repeat
      if not rollover(barSprite) then exit repeat
    end repeat
  end if
end

-------------------------------------------------------------------------


on setScrollBox
  global  scrollPos,scrollLineSize,maxScroll,boxSprite,botBoxPos,topBoxPos,contentSprite,topOfScroll,totalScroll,scrollPos
  put float(scrollPos)/maxScroll into p
  put float(botBoxPos-topBoxPos)*p+topBoxPos into v
  set the locV of sprite boxSprite = v
  set the locV of sprite contentSprite = topOfScroll+(totalScroll/2)-scrollPos
  updateStage
end

-------------------------------------------------------------------------

on puppet
  repeat with i = 1 to 48
    puppetsprite (i) , false
    updatestage
  end repeat
end puppet

-------------------------------------------------------------------------

on highlight
  
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = variable + 1
    repeat while rollOver (48)
      set the cursor of sprite (48) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 48 to variable
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        puppet
        puppetSound  "CLICK.wav"
        updateStage
        go  "next"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = variable + 1
    repeat while rollOver (47)
      set the cursor of sprite (47) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        puppet
        puppetSound  "CLICK.wav"
        updateStage
        go  "menu"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = variable + 1
    repeat while rollOver (46)
      set the cursor of sprite (46) to [the number of member "pointer", the number of member "pointer mask"] 
      set the castnum of sprite 46 to variable
      if the mouseDown then
        repeat while the stilldown
          nothing
        end repeat
        puppet
        puppetSound  "CLICK.wav"
        updateStage
        go  "last"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

-------------------------------------------------------------------------

-- ===== member 46 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

-- ===== member 47 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 48 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 2
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 1
  puppet
  puppetSound 0
  updatestage
  go  "last"
end

-- ===== member 49 [script] name='' spec=0001
on mouseDown
  puppetSprite 16,TRUE
  set the castNum of sprite 16 to 4
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 16 to 3
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 50 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 6
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 5
  puppet
  puppetSound 0
  updatestage
  go  "next"
end

-- ===== member 51 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin22"
end

-- ===== member 52 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "clin20"
end

