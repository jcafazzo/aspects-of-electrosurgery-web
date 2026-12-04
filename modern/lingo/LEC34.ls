-- ===== member 63 [script] name='' spec=0003
on startMovie
  global gbioheat
  put gbioheat into field "gbioheat"
  if gbioheat = 1 then
    set gbioheat = 2
    put gbioheat into field "gbioheat"
  else
    if gbioheat = 3 then
      set gbioheat = 3
      put gbioheat into field "gbioheat"
    end if
  end if
  put gbioheat into field "gbioheat"
  
  repeat with i = 13 to 15
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with i = 9 to 11
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
end startmovie

----------------------------------------------------------------

on highlight
  if rollOver (13) then
    put the castnum of sprite 13 into variable
    set variable = member 6
    repeat while rollOver (13)
      set the castnum of sprite 13 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        visible
        puppet
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 5
    set the castnum of sprite 13 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (14) then
    put the castnum of sprite 14 into variable
    set variable = member 4
    repeat while rollOver (14)
      set the castnum of sprite 14 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        visible
        puppet
        go  "menu"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 3
    set the castnum of sprite 14 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (15) then
    put the castnum of sprite 15 into variable
    set variable = member 2
    repeat while rollOver (15)
      set the castnum of sprite 15 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        visible
        puppet
        go "last"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 15 to variable
    updatestage
  else
    nothing
  end if
end highlight

----------------------------------------------------------------

on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

----------------------------------------------------------------

on visible
  repeat with i = 18 to 48
    set the visible of sprite (i) to false
    updatestage
  end repeat
  updatestage
end

-- ===== member 64 [script] name='' spec=0001
on exitFrame
  visible
  updatestage
end

-- ===== member 65 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec35"
end

-- ===== member 66 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "lec33"
end

-- ===== member 67 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 105 of movie "menu"
  else
    go to frame 105 of movie "macmenu"
  end if
end if
end

-- ===== member 68 [script] name='' spec=0001
on exitFrame
  global roll8, roll9, roll10
  highlight
  go to the frame
  
  if rollover(9) then
    set the visible of sprite 28 to TRUE
    set the visible of sprite 30 to TRUE
    set the visible of sprite 22 to TRUE
    set roll8=1
    set roll9=0
    set roll10=0
  end if
  
  if rollover(10) then
    set the visible of sprite 27 to TRUE
    set the visible of sprite 31 to TRUE
    set the visible of sprite 20 to TRUE
    set roll9=1
    set roll8=0
    set roll10=0
  end if
  
  if rollover(11) then
    set the visible of sprite 29 to TRUE
    set the visible of sprite 32 to TRUE
    set the visible of sprite 21 to TRUE
    set roll10=1
    set roll9=0
    set roll8=0
  end if
  
  put the locV of sprite 9  into area
  put the locV of sprite 10 into current
  put the locV of sprite 11 into time
  set thermomax = 150
  set heat =(current*current*time)/(area*area)
  set thermo=heat
  
  
  if thermo>243 then
    set the visible of sprite 43 to TRUE
    set the visible of sprite 24 to FALSE
    set the visible of sprite 23 to FALSE    
    set the visible of sprite 19 to FALSE
    set the visible of sprite 18 to FALSE
    
    
    set the visible of sprite 44 to TRUE
    set the visible of sprite 33 to TRUE
    set the visible of sprite 37 to TRUE
    set the visible of sprite 45 to TRUE
    
  else if thermo>223  then
    set the visible of sprite 43 to FALSE
    set the visible of sprite 24 to TRUE
    set the visible of sprite 23 to FALSE    
    set the visible of sprite 19 to FALSE
    set the visible of sprite 18 to FALSE
    
    set the visible of sprite 44 to TRUE
    set the visible of sprite 34 to TRUE
    set the visible of sprite 38 to TRUE
    set the visible of sprite 46 to TRUE
    
  else if thermo>187  then
    set the visible of sprite 43 to FALSE
    set the visible of sprite 24 to FALSE
    set the visible of sprite 23 to TRUE  
    set the visible of sprite 19 to FALSE
    set the visible of sprite 18 to FALSE
    
    set the visible of sprite 44 to TRUE
    set the visible of sprite 35 to TRUE
    set the visible of sprite 39 to TRUE
    set the visible of sprite 47 to TRUE
    
  else if thermo>133  then
    set the visible of sprite 43 to FALSE
    set the visible of sprite 24 to FALSE
    set the visible of sprite 23 to FALSE    
    set the visible of sprite 19 to TRUE
    set the visible of sprite 18 to FALSE
    
    set the visible of sprite 44 to TRUE
    set the visible of sprite 36 to TRUE
    set the visible of sprite 40 to TRUE
    set the visible of sprite 48 to TRUE
  else
    set the visible of sprite 43 to FALSE
    set the visible of sprite 24 to FALSE
    set the visible of sprite 23 to FALSE    
    set the visible of sprite 19 to FALSE
    set the visible of sprite 18 to TRUE
    
    set the visible of sprite 44 to TRUE
    set the visible of sprite 41 to TRUE
    set the visible of sprite 25 to TRUE
    set the visible of sprite 26 to TRUE
    
  end if
  
  if thermo<88 then set thermo=88
  set  the puppet of sprite (16) to TRUE
  set the  height of sprite 16 to 300-thermo
  set the locV of sprite 16 to thermo-7
  updateStage
end


on enterFrame
  set roll8=0
  set roll9=0
  set roll10=0
  repeat with n=48 down to 24
    puppetSprite n, TRUE
    set the visible of sprite n to FALSE
  end repeat
  
  repeat with n=22 down to 18
    puppetSprite n, TRUE
    set the visible of sprite n to FALSE
  end repeat
end

on mouseUp
  puppetsound "mouseup.wav"
end


on mouseDown
  puppetsound "mousedn.wav"
  set the constraint of sprite 9 to 6
  set the constraint of sprite 10 to 7
  set the constraint of sprite 11 to 8
end

-- ===== member 69 [script] name='' spec=0001
on mouseDown
  puppetSprite 13,TRUE
  set the castNum of sprite 13 to 12
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 13 to 11
  puppet
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 70 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 10
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 14 to 9
  puppet
  puppetSound 0
  updatestage
  go "menu"
end

-- ===== member 71 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 7
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 15 to 8
  puppet
  puppetSound 0
  updatestage
  go "last"
end

