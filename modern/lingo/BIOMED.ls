-- ===== member 1 [script] name='' spec=0001
on mousedown
  cutting
end

-- ===== member 2 [script] name='' spec=0001
on mouseUp
  cutbutton
end

-- ===== member 3 [script] name='' spec=0001
on mouseDown
  forced
  go to frame 5
end

-- ===== member 4 [script] name='' spec=0003
on highlight
  if rollOver (48) then
    put the castnum of sprite 48 into variable
    set variable = member 962
    repeat while rollOver (48)
      set the castnum of sprite 48 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet2
        go "next"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 961
    set the castnum of sprite 48 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 960
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet2
        go "exit"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 959
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (46) then
    put the castnum of sprite 46 into variable
    set variable = member 958
    repeat while rollOver (46)
      set the castnum of sprite 46 to variable
      if the mouseDown then
        puppetSound "CLICK.wav"
        updateStage
        repeat while the stillDown
          nothing
        end repeat
        puppet2
        go "last"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 957
    set the castnum of sprite 46 to variable
    updatestage
  else
    nothing
  end if
end highlight

-- ===== member 5 [script] name='' spec=0001
on exitFrame
  repeat with i = 30 to 31
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  go the frame
end

-- ===== member 6 [script] name='' spec=0001
on exitFrame
  repeat with i = 30 to 33
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  go the frame
end

-- ===== member 7 [script] name='' spec=0001
on mouseDown
  puppet2
  puppetSprite 43,TRUE
  set the castNum of sprite 43 to 952
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 43 to 951
  puppetSound 0
  updatestage
  go "last"
end

-- ===== member 8 [script] name='' spec=0001
on mouseDown
  puppet2
  puppetSprite 45,TRUE
  set the castNum of sprite 45 to 954
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 45 to 953
  puppetSound 0
  updatestage
  go "next"
end

-- ===== member 9 [script] name='' spec=0001
on mouseDown
  puppet2
  puppetSprite 44,TRUE
  set the castNum of sprite 44 to 956
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
end

on mouseUp
  set the castNum of sprite 44 to 955
  puppetSound 0
  updatestage
  go "exit"
end

-- ===== member 10 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Bio47"
end

-- ===== member 11 [script] name='' spec=0001
on exitFrame
  global ginteractive
  set ginteractive = 1 
  go to frame 1 of movie "quiz2"
end

-- ===== member 12 [script] name='' spec=0001
on exitFrame
  if the machineType = 256 then
    go to frame 115 of movie "menu"
  else
    go to frame 115 of movie "macmenu"
  end if
end if
end

-- ===== member 13 [script] name='' spec=0003
on frequency
  global gESUpower
  if gESUpower = 0 then
    puppetSprite 1, true
    set the height of sprite 1 to 0
  end if
  if gESUpower = 5 then
    puppetSprite 1, true
    set the height of sprite 1 to 9
  end if
  if gESUpower = 15 then
    puppetSprite 1, true
    set the height of sprite 1 to 18
  end if
  if gESUpower = 20 then
    puppetSprite 1, true
    set the height of sprite 1 to 27
  end if
  if gESUpower = 25 then
    puppetSprite 1, true
    set the height of sprite 1 to 36
  end if
  if gESUpower = 30 then
    puppetSprite 1, true
    set the height of sprite 1 to 45
  end if
  if gESUpower = 35 then
    puppetSprite 1, true
    set the height of sprite 1 to 54
  end if
  if gESUpower = 40 then
    puppetSprite 1, true
    set the height of sprite 1 to 63
  end if
  if gESUpower = 45 then
    puppetSprite 1, true
    set the height of sprite 1 to 72
  end if
  if gESUpower = 50 then
    puppetSprite 1, true
    set the height of sprite 1 to 81
  end if
  if gESUpower = 55 then
    puppetSprite 1, true
    set the height of sprite 1 to 90
  end if
  if gESUpower = 60 then
    puppetSprite 1, true
    set the height of sprite 1 to 99
  end if
  if gESUpower = 65 then
    puppetSprite 1, true
    set the height of sprite 1 to 108
  end if
  if gESUpower = 70 then
    puppetSprite 1, true
    set the height of sprite 1 to 117
  end if
  if gESUpower = 75 then
    puppetSprite 1, true
    set the height of sprite 1 to 126
  end if
  if gESUpower = 80 then
    puppetSprite 1, true
    set the height of sprite 1 to 135
  end if
  if gESUpower = 85 then
    puppetSprite 1, true
    set the height of sprite 1 to 144
  end if
  if gESUpower = 90 then
    puppetSprite 1, true
    set the height of sprite 1 to 153
  end if
  if gESUpower = 95 then
    puppetSprite 1, true
    set the height of sprite 1 to 162
  end if
  if gESUpower = 100 then
    puppetSprite 1, true
    set the height of sprite 1 to 171
  end if
end frequency

-- ===== member 14 [script] name='' spec=0001
on mousedown
  repeat while the mousedown
    puppet
    updatestage
  end repeat
end

-- ===== member 15 [script] name='' spec=0001
on mousedown
  forced
  set the picture of member "master" to the picture of cast "force"
  updatestage
end

-- ===== member 16 [script] name='' spec=0001
on mousedown
  spray
  set the picture of cast "master" to the picture of cast "spray"
  updatestage
  
end

-- ===== member 17 [script] name='' spec=0001
on mousedown
  global gESUpower
  reset
  put "0" into field "power"
  set gESUpower = field "power"
  go to frame 2
end

-- ===== member 18 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 19 [script] name='' spec=0001
on mouseDown
  go to frame 5
end

-- ===== member 20 [script] name='' spec=0001
on exitFrame
  go the frame
end

-- ===== member 21 [script] name='' spec=0001
on mouseDown
  go to frame 3
end

-- ===== member 22 [script] name='' spec=0001
on mouseDown
  forced
  go to frame 15
end

-- ===== member 23 [script] name='' spec=0001
on exitFrame
  abort
end

-- ===== member 24 [script] name='' spec=0001
on mousedown
  go to frame 2
end

-- ===== member 25 [script] name='' spec=0001
on mousedown
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  
  go to frame 3
end

-- ===== member 26 [script] name='' spec=0001
on mouseUp
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go to frame 5
end

-- ===== member 27 [script] name='' spec=0001
on mousedown
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
  go to frame 3
end

-- ===== member 28 [script] name='' spec=0003
on display
  global gESUpower
  set gESUpower = field "power"
  if gESUpower = 0 then 
    set the picture of member "powerswitch" to the picture of member "00"
  end if
  if gESUpower = 5 then 
    set the picture of member "powerswitch" to the picture of member "5"
  end if
  if gESUpower = 10 then 
    set the picture of member "powerswitch" to the picture of member "10"
  end if
  if gESUpower = 15 then 
    set the picture of member "powerswitch" to the picture of member "15"
  end if
  if gESUpower = 20 then 
    set the picture of member "powerswitch" to the picture of member "20"
  end if
  if gESUpower = 25 then 
    set the picture of member "powerswitch" to the picture of member "25"
  end if
  if gESUpower = 30 then 
    set the picture of member "powerswitch" to the picture of member "30"
  end if
  if gESUpower = 35 then 
    set the picture of member "powerswitch" to the picture of member "35"
  end if
  if gESUpower = 40 then 
    set the picture of member "powerswitch" to the picture of member "40"
  end if
  if gESUpower = 45 then 
    set the picture of member "powerswitch" to the picture of member "45"
  end if
  if gESUpower = 50 then 
    set the picture of member "powerswitch" to the picture of member "50"
  end if
  if gESUpower = 55 then 
    set the picture of member "powerswitch" to the picture of member "55"
  end if
  if gESUpower = 60 then 
    set the picture of member "powerswitch" to the picture of member "60"
  end if
  if gESUpower = 65 then 
    set the picture of member "powerswitch" to the picture of member "65"
  end if
  if gESUpower = 70 then 
    set the picture of member "powerswitch" to the picture of member "70"
  end if
  if gESUpower = 75 then 
    set the picture of member "powerswitch" to the picture of member "75"
  end if
  if gESUpower = 80 then 
    set the picture of member "powerswitch" to the picture of member "80"
  end if
  if gESUpower = 85 then 
    set the picture of member "powerswitch" to the picture of member "85"
  end if
  if gESUpower = 90 then 
    set the picture of member "powerswitch" to the picture of member "90"
  end if
  if gESUpower = 95 then 
    set the picture of member "powerswitch" to the picture of member "95"
  end if
  if gESUpower = 100 then 
    set the picture of member "powerswitch" to the picture of member "99"
  end if
  updatestage
end

-- ===== member 29 [script] name='' spec=0003
on startmovie
  global gmemberm,gbuttons,gbuttonmember,gtextmember,gsmalllight, gESUpower
  repeat with i = 43 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  set gbuttons = 0 
  put "0" into field "power"
  set gmember = member 930
  --sets spray coag as default fulg-
  put 30 into field "power"
  set gESUpower = field "power"
  set the picture of cast "powerswitch" to the picture of cast "30"
  updatestage
  set gsmalllight = member 966
  set gtextmember = member 941
  set gbuttonmember = 937
  set gmember = member 930
end startmovie

on constrain
  set the constraint of sprite 21 to 20
  set the constraint of sprite 22 to 21
  set the constraint of sprite 23 to 21
  set the puppet of sprite 1 to true
  set the puppet of sprite 22 to true
  set the puppet of sprite 23 to true
  set the locH of sprite 22 = the locH of sprite 21 - 20
  set the locV of sprite 22 = the locV of sprite 21 - 25
  set the locH of sprite 23 = the locH of sprite 21 - 35
  set the locV of sprite 23 = the locV of sprite 21 - 10
end constrain


on forced
  global gmember,gbuttonmember,gtextmember,gsmalllight
  set gbuttonmember = 936
  set gtextmember = member 940
  set gsmalllight = member 965
  set gmember = member 929
  forcedspraybuttons
end forced

on cutting
  global gmember,gbuttonmember
  set gbuttonmember = 935
  forcedspraybuttons
end cutting



on spray
  global gmember, gbuttonmember,gtextmember,gsmalllight
  set gsmalllight = member 966
  set gtextmember = member 941
  set gbuttonmember = 937
  set gmember = member 930
  forcedspraybuttons
end spray

on cutbutton
  global gcutbuttonmember
  set gcutbuttonmember = member 969
  
  set variable45 = member gcutbuttonmember
  set the castnum of sprite (45) to variable45
  updatestage
end cutbutton

on forcedspraybuttons
  global gbuttonmember
  put the castnum of sprite (13) into variable13
  set variable13 = member gbuttonmember
  set the castnum of sprite (13) to variable13
  updatestage
end forcedspraybuttons




on coag
  global gmember,gbuttonmember,gtextmember,gsmalllight
  repeat while the mousedown
    put the castnum of sprite (21) into variable
    put the castnum of sprite (1) into variable1
    put the castnum of sprite (13) into variable13
    put the castnum of sprite (14) into variable14
    put the castnum of sprite (24) into variable24
    set variable24 = gsmalllight
    set variable14 =  gtextmember 
    set variable13 =  gbuttonmember
    set variable1 = gmember
    set variable = member 901
    set the castnum of sprite (21) to variable
    set the castnum of sprite (1) to variable1
    set the castnum of sprite (13) to variable13
    set the castnum of sprite (14) to variable14
    set the castnum of sprite (24) to variable24
    updatestage
    put the castnum of sprite (21) into variable
    put the castnum of sprite (1) into variable1
    put the castnum of sprite (13) into variable13
    put the castnum of sprite (14) into variable14
    put the castnum of sprite (24) into variable24
    set variable24 = gsmalllight
    set variable14 = gtextmember 
    set variable13 =  gbuttonmember
    set variable1 = gmember
    set variable = member 902 
    set the castnum of sprite (21) to variable 
    set the castnum of sprite (1) to variable1
    set the castnum of sprite (13) to variable13
    set the castnum of sprite (14) to variable14
    set the castnum of sprite (24) to variable24
    updatestage
    put the castnum of sprite (21) into variable
    put the castnum of sprite (1) into variable1
    put the castnum of sprite (13) into variable13
    put the castnum of sprite (14) into variable14
    put the castnum of sprite (24) into variable24
    set variable24 = gsmalllight
    set variable14 =  gtextmember 
    set variable13 =  gbuttonmember
    set variable1 = gmember
    set variable = member 903
    set the castnum of sprite (21) to variable 
    set the castnum of sprite (1) to variable1
    set the castnum of sprite (13) to variable13
    set the castnum of sprite (14) to variable14
    set the castnum of sprite (24) to variable24
    updatestage
  end repeat
end coag


on puppet 
  set the puppet of sprite (the clickOn) to true
  set the moveableSprite of sprite (the clickOn) to true
  set the cursor of sprite (the clickOn) to [the number of member "grabber", the number of member "grabber mask"]
  updatestage
end puppet

on puppet2
  repeat with i = 1 to 48 
  set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet2

on reset
  set the castnum of sprite (1) to member 932
  set the height of sprite 1 to 171
  updatestage
end reset

-- ===== member 30 [script] name='' spec=0001
on mousedown
  put empty into mouseUp 
  if field "power" = 0 then
    nothing 
  else
    puppetsound "cut"
    updatestage
    repeat while the mousedown
      global gESUpower
      set gESUpower = field "power"
      frequency
      puppet
      cut
    end repeat
    set variable1 =  member 932
    set the castnum of sprite 1 to variable1
    set variable21 = member 897
    set the castnum of sprite 21 to variable21
    updatestage
  end if
end



on mouseUp
  put empty into mousedown 
  set variable1 =  member 932
  set the castnum of sprite 1 to variable1
  set variable24 =  member 967
  set the castnum of sprite (24) to variable24
  set the picture of cast "penmaster" to the picture of cast "orginal"
  updatestage
  puppetsound 0
  reset
end

-- ===== member 31 [script] name='' spec=0001
on exitFrame
  repeat with i = 8 to 9
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with i = 15 to 18
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with i = 22 to 23
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  repeat with i = 21 to 21
    set the cursor of sprite (i) to [the number of member "closed", the number of member "closed mask"]
  end repeat
  if field "power" = 0 then 
    reset
    constrain
  else
    highlight
    constrain
    frequency
    updatestage
  end if
  set the moveableSprite of sprite 21 to TRUE
  go the frame
end

-- ===== member 32 [script] name='' spec=0001
on mousedown
  global gESUpower
  set gESUpower = field "power"
  repeat while the mousedown
    nothing 
  end repeat
  if field "power" = 100 then
    set count = field "power" + 0
  else
    set count = field "power" + 5
    put count into field "power"
  end if
  display
end

-- ===== member 33 [script] name='' spec=0001
on mousedown
  if field "power" = 0 then
    nothing
  else
    puppetsound "coag"
    repeat while the mousedown
      global gESUpower
      set gESUpower = field "power"
      puppet
      coag
    end repeat
    set variable21 = member 897
    set the castnum of sprite 21 to variable21
    updatestage
  end if
end



on mouseUp
  set variable1 =  member 932
  set the castnum of sprite 1 to variable1
  set the picture of cast "penmaster" to the picture of cast "orginal"
  puppetsound 0
  updatestage
end

-- ===== member 34 [script] name='' spec=0001
on mousedown
  global gESUpower
  set gESUpower = field "power"
  repeat while the mousedown
    nothing 
  end repeat
  if field "power" = 0 then
    set count = field "power" - 0
  else
    set count = field "power" - 5
    put count into field "power"
  end if
  display
end

-- ===== member 123 [script] name='' spec=0003
on cut
  repeat while the mousedown
    put the castnum of sprite (21) into variable
    put the castnum of sprite (1) into variable1
    put the castnum of sprite (13) into variable13
    put the castnum of sprite (14) into variable14
    put the castnum of sprite (24) into variable24
    
   
    set variable24 = member 964
    set variable14 = member 939
    set variable13 = member 935
    set variable1 = member 931
    set variable = member 898
    set the castnum of sprite (21) to variable 
    set the castnum of sprite (1) to variable1 
    set the castnum of sprite (13) to variable13 
    set the castnum of sprite (14) to variable14 
    set the castnum of sprite (24) to variable24 
   
    updatestage
    put the castnum of sprite (21) into variable
    put the castnum of sprite (1) into variable1
    put the castnum of sprite (13) into variable13
    put the castnum of sprite (14) into variable14
    put the castnum of sprite (24) into variable24
    
   
    set variable24 = member 964
    set variable14 = member 939
    set variable13 = member 935
    set variable1 = member 931
    set variable = member 899
    set the castnum of sprite (21) to variable 
    set the castnum of sprite (1) to variable1
    set the castnum of sprite (13) to variable13 
    set the castnum of sprite (14) to variable14 
    set the castnum of sprite (24) to variable24 
   
    updatestage
    put the castnum of sprite (21) into variable
    put the castnum of sprite (1) into variable1
    put the castnum of sprite (13) into variable13
    put the castnum of sprite (14) into variable14
    put the castnum of sprite (24) into variable24
    
   
    set variable24 = member 964
    set variable14 = member 939
    set variable13 = member 935
    set variable1 = member 931
    set variable = member 900
    set the castnum of sprite (21) to variable 
    set the castnum of sprite (1) to variable1 
    set the castnum of sprite (13) to variable13 
    set the castnum of sprite (14) to variable14 
    set the castnum of sprite (24) to variable24 
   
    updatestage
  end repeat
on mouseUp
  put the castnum of sprite 21 into variable21
  set variable21 = member 897
  set the castnum of sprite 21 to variable21
  updatestage
end cut

