-- ===== member 11 [script] name='' spec=0003
on startMovie
  global gscore,ghallexam
  put ghallexam into member "ghallexam"
  set ghallexam = 1
  put "" into field "cmanumber"
  put "" into field "scorefield"
  
  if gscore = 0 then
    put "0" into member "scorefield"
    diceroll
  else if gscore = 1 then
    put "1" into member "scorefield"
    diceroll
  else if gscore = 2 then 
    put "2" into member "scorefield"
    diceroll
  else if gscore = 3 then 
    put "3" into member "scorefield"
    diceroll
  else if gscore = 4 then 
    put "4" into member "scorefield"
    diceroll
  else if gscore = 5 then 
    put "5" into member "scorefield"
    diceroll
  else if gscore = 6 then 
    put "6" into member "scorefield" 
    diceroll6
  else if gscore = 7 then 
    put "7" into member "scorefield"
    diceroll7
  else if gscore = 8 then 
    put "8" into member "scorefield"
    diceroll8
  else if gscore = 9 then 
    put "9" into member "scorefield"
    diceroll9
  else if gscore = 10 then 
    put "10" into member "scorefield"
    diceroll10
  end if
  
  
  
  
  repeat with ss = 43 to 48
    set the cursor of sprite (ss) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
end

-- ===== member 18 [script] name='' spec=0003
on highlight
  if rollOver (47) then
    
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the cursor of sprite (47) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 47 to variable
      if the mouseDown then
        go "hall"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
end

-- ===== member 21 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 25 [script] name='' spec=0001
on exitFrame
  quit
end

-- ===== member 30 [script] name='' spec=0003
---script for user who scores 5 or less out of 10 on quiz get F Grade---

on diceroll
  global gcmanumber
  put random(1) + random(7) into diceRoll
  set x = diceRoll
  if (x) = 2 then
    put "cmaf2f25" into gcmanumber
  end if
  if (x) = 3 then
    put "cmaf3f35" into gcmanumber
  end if
  if (x) = 4 then
    put "cmaf4f45" into gcmanumber
  end if
  if (x) = 5 then
    put "cmaf5f55" into gcmanumber
  end if
  if (x) = 6 then
    put "cmaf6f65" into gcmanumber
  end if
  if (x) = 7 then
    put "cmaf7f75" into gcmanumber
  end if
  if (x) = 8 then
    put "cmaf8f85" into gcmanumber
  end if
  put gcmanumber into field "cmanumber"
end diceroll

---script for user who scores 6 out of 10 on quiz get D Grade---

on diceroll6
  global gcmanumber
  put random(1) + random(7) into diceRoll
  set x = diceRoll
  if (x) = 2 then
    put "cmaa2d25" into gcmanumber
  end if
  if (x) = 3 then
    put "cmaa3d35" into gcmanumber
  end if
  if (x) = 4 then
    put "cmaa4d45" into gcmanumber
  end if
  if (x) = 5 then
    put "cmaa5d55" into gcmanumber
  end if
  if (x) = 6 then
    put "cmaa6d65" into gcmanumber
  end if
  if (x) = 7 then
    put "cmaa7d75" into gcmanumber
  end if
  if (x) = 8 then
    put "cmaa8d85" into gcmanumber
  end if
  put gcmanumber into field "cmanumber"
end diceroll6

---script for user who scores 7 out of 10 on quiz get C grade---

on diceroll7
  global gcmanumber
  put random(1) + random(7) into diceRoll
  set x = diceRoll
  if (x) = 2 then
    put "cmaa2c25" into gcmanumber
  end if
  if (x) = 3 then
    put "cmaa3c35" into gcmanumber
  end if
  if (x) = 4 then
    put "cmaa4c45" into gcmanumber
  end if
  if (x) = 5 then
    put "cmaa5c55" into gcmanumber
  end if
  if (x) = 6 then
    put "cmaa6c65" into gcmanumber
  end if
  if (x) = 7 then
    put "cmaa7c75" into gcmanumber
  end if
  if (x) = 8 then
    put "cmaa8c85" into gcmanumber
  end if
  put gcmanumber into field "cmanumber"
end diceroll7

---script for user who scores 8 out of 10 on quiz get B grade---

on diceroll8
  global gcmanumber
  put random(1) + random(7) into diceRoll
  set x = diceRoll
  if (x) = 2 then
    put "cmaa2b25" into gcmanumber
  end if
  if (x) = 3 then
    put "cmaa3b35" into gcmanumber
  end if
  if (x) = 4 then
    put "cmaa4b45" into gcmanumber
  end if
  if (x) = 5 then
    put "cmaa5b55" into gcmanumber
  end if
  if (x) = 6 then
    put "cmaa6b65" into gcmanumber
  end if
  if (x) = 7 then
    put "cmaa7b75" into gcmanumber
  end if
  if (x) = 8 then
    put "cmaa8b85" into gcmanumber
  end if
  put gcmanumber into field "cmanumber"
end diceroll8

---script for user who scores 9 out of 10 on quiz get A grade---

on diceroll9
  global gcmanumber
  put random(1) + random(7) into diceRoll
  set x = diceRoll
  if (x) = 2 then
    put "cmaa2a25" into gcmanumber
  end if
  if (x) = 3 then
    put "cmaa3a35" into gcmanumber
  end if
  if (x) = 4 then
    put "cmaa4a45" into gcmanumber
  end if
  if (x) = 5 then
    put "cmaa5a55" into gcmanumber
  end if
  if (x) = 6 then
    put "cmaa6a65" into gcmanumber
  end if
  if (x) = 7 then
    put "cmaa7a75" into gcmanumber
  end if
  if (x) = 8 then
    put "cmaa8a85" into gcmanumber
  end if
  put gcmanumber into field "cmanumber"
end diceroll9

---script for user who scores 10 out of 10 on quiz get P or Perfect grade---

on diceroll10
  global gcmanumber
  put random(1) + random(7) into diceRoll
  set x = diceRoll
  if (x) = 2 then
    put "cmaa2P25" into gcmanumber
  end if
  if (x) = 3 then
    put "cmaa3P35" into gcmanumber
  end if
  if (x) = 4 then
    put "cmaa4P45" into gcmanumber
  end if
  if (x) = 5 then
    put "cmaa5P55" into gcmanumber
  end if
  if (x) = 6 then
    put "cmaa6P65" into gcmanumber
  end if
  if (x) = 7 then
    put "cmaa7P75" into gcmanumber
  end if
  if (x) = 8 then
    put "cmaa8P85" into gcmanumber
  end if
  put gcmanumber into field "cmanumber"
end diceroll10

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  quit
end

-- ===== member 36 [script] name='' spec=0001
on exitFrame
  go to frame "1back" of movie "menu"
end

